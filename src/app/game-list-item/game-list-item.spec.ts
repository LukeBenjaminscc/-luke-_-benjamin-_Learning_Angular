// @ts-ignore
// @ts-ignore
// @ts-ignore

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GameListItem } from './game-list-item';

import { Component, Input} from '@angular/core';


describe('GameListItem', () => {
  let component: GameListItem;
  let fixture: ComponentFixture<GameListItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GameListItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GameListItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});


